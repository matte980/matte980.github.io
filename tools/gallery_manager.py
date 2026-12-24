#!/usr/bin/env python3

from pathlib import Path
import logging
import shutil
import tempfile
import tkinter as tk
from tkinter import filedialog, messagebox, ttk

from PIL import Image, ImageTk

from image_compression import FORMATS_BY_EXTENSION, compress_image

REPO_ROOT = Path(__file__).resolve().parent.parent
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"}


def common_prefix(names):
    prefix = ""
    if names:
        prefix = Path(names[0]).stem
        for name in names[1:]:
            stem = Path(name).stem
            while prefix and not stem.startswith(prefix):
                prefix = prefix[:-1]
    prefix = prefix.rstrip(" _-.")
    return prefix + "_" if prefix else ""


class GalleryManager:
    def __init__(self, root):
        self.root = root
        self.root.title("Gallery Studio")
        self.root.geometry("1160x780")
        self.root.minsize(800, 600)
        self.root.configure(background="#f5f4f0")
        self.destination = None
        self.items = []
        self.thumb_cache = {}
        self.selected_indices = set()
        self.selection_anchor = None
        self.collapse_selection_on_release = False
        self.drag_start = None
        self.drag_origin = None
        self.dragging = False
        self.drop_target = None

        style = ttk.Style(root)
        style.theme_use("clam")
        style.configure(".", background="#f5f4f0", foreground="#242824", font=("Helvetica", 12))
        style.configure("Title.TLabel", font=("Helvetica", 25, "bold"))
        style.configure("Muted.TLabel", foreground="#777e77", font=("Helvetica", 11))
        style.configure("Section.TLabel", font=("Helvetica", 14, "bold"))
        style.configure("TButton", padding=(13, 8), background="#e8e9e3", borderwidth=0)
        style.map("TButton", background=[("active", "#dce1d8"), ("pressed", "#d1d8ce")])
        style.configure("Primary.TButton", background="#304c3f", foreground="#ffffff", padding=(15, 9))
        style.map("Primary.TButton", background=[("active", "#426451"), ("pressed", "#243d31")])
        style.configure("TEntry", padding=5, fieldbackground="#ffffff", bordercolor="#d9ddd5")
        style.configure("TCombobox", padding=5, fieldbackground="#ffffff", bordercolor="#d9ddd5")

        top = ttk.Frame(root, padding=(24, 22, 24, 10))
        top.pack(fill="x")
        heading = ttk.Frame(top)
        heading.pack(side="left", fill="x", expand=True)
        ttk.Label(heading, text="Gallery Studio", style="Title.TLabel").pack(anchor="w")
        ttk.Label(heading, text="Le tue fotografie, nell'ordine che vuoi.", style="Muted.TLabel").pack(anchor="w", pady=(3, 0))
        ttk.Button(top, text="+  Aggiungi foto", style="Primary.TButton", command=self.add_photos).pack(side="right")

        controls = ttk.Frame(root, padding=(24, 10, 24, 14))
        controls.pack(fill="x")
        ttk.Label(controls, text="GALLERIA", style="Muted.TLabel").pack(side="left", padx=(0, 10))
        self.project_combo = ttk.Combobox(controls, width=32, state="readonly")
        self.project_combo.pack(side="left", padx=(0, 10))
        self.project_combo.bind("<<ComboboxSelected>>", lambda _event: self.load_project())
        ttk.Button(controls, text="Scegli cartella…", command=self.choose_folder).pack(side="left")
        ttk.Button(controls, text="Rimuovi selezionate", command=self.remove_selected).pack(side="right")
        ttk.Button(controls, text="→", command=lambda: self.move_selected(1)).pack(side="right", padx=(5, 10))
        ttk.Button(controls, text="←", command=lambda: self.move_selected(-1)).pack(side="right")

        gallery_header = ttk.Frame(root, padding=(24, 4, 24, 8))
        gallery_header.pack(fill="x")
        self.gallery_title = ttk.Label(gallery_header, text="Le tue foto", style="Section.TLabel")
        self.gallery_title.pack(side="left")
        ttk.Button(gallery_header, text="Seleziona tutte", command=self.select_all).pack(side="right")
        ttk.Label(gallery_header, text="⌘ clic · Shift clic · trascina per riordinare", style="Muted.TLabel").pack(side="right", padx=(0, 12))

        gallery = ttk.Frame(root, padding=(24, 0, 24, 0))
        gallery.pack(fill="both", expand=True)

        self.canvas = tk.Canvas(gallery, background="#eceee8", highlightthickness=0, cursor="hand2")
        scrollbar = ttk.Scrollbar(gallery, orient="vertical", command=self.canvas.yview)
        self.canvas.configure(yscrollcommand=scrollbar.set)
        scrollbar.pack(side="right", fill="y")
        self.canvas.pack(side="left", fill="both", expand=True)

        self.canvas.bind("<Configure>", lambda _event: self.draw_cards())
        self.canvas.bind("<ButtonPress-1>", self.start_drag)
        self.canvas.bind("<Command-ButtonPress-1>", lambda event: self.start_drag(event, "toggle"))
        self.canvas.bind("<Shift-ButtonPress-1>", lambda event: self.start_drag(event, "range"))
        self.canvas.bind("<Command-Shift-ButtonPress-1>", lambda event: self.start_drag(event, "add-range"))
        self.canvas.bind("<B1-Motion>", self.drag_motion)
        self.canvas.bind("<ButtonRelease-1>", self.finish_drag)
        self.canvas.bind("<MouseWheel>", self.scroll_gallery)
        self.root.bind("<Command-a>", self.select_all_shortcut)

        export = ttk.Frame(root, padding=(24, 16, 24, 6))
        export.pack(fill="x")
        ttk.Label(export, text="ESPORTAZIONE", style="Muted.TLabel").grid(row=0, column=0, columnspan=8, sticky="w", pady=(0, 7))
        ttk.Label(export, text="Prefisso").grid(row=1, column=0, sticky="w")
        self.prefix_entry = ttk.Entry(export, width=24)
        self.prefix_entry.grid(row=1, column=1, padx=(8, 16))

        ttk.Label(export, text="Inizia da").grid(row=1, column=2, sticky="w")
        self.start_entry = ttk.Entry(export, width=8)
        self.start_entry.insert(0, "1")
        self.start_entry.grid(row=1, column=3, padx=(8, 16))

        ttk.Label(export, text="Cifre").grid(row=1, column=4, sticky="w")
        self.digits_entry = ttk.Entry(export, width=8)
        self.digits_entry.insert(0, "2")
        self.digits_entry.grid(row=1, column=5, padx=(8, 16))

        ttk.Label(export, text="Estensione").grid(row=1, column=6, sticky="w")
        self.extension_entry = ttk.Entry(export, width=8)
        self.extension_entry.insert(0, ".jpg")
        self.extension_entry.grid(row=1, column=7, padx=(8, 16))
        ttk.Button(export, text="Salva ordine", command=self.save_order_only).grid(row=2, column=0, columnspan=2, sticky="w", pady=(10, 0))
        ttk.Button(export, text="Esporta e rinomina", style="Primary.TButton", command=self.export_gallery).grid(row=2, column=2, columnspan=3, sticky="w", pady=(10, 0))

        self.status = ttk.Label(root, text="", anchor="w", padding=(24, 4, 24, 14), style="Muted.TLabel")
        self.status.pack(fill="x")

        self.project_paths = self.discover_projects()
        self.project_combo["values"] = [name for name, _path in self.project_paths]
        if self.project_paths:
            self.project_combo.current(0)
            self.load_project()

    def discover_projects(self):
        roots = [
            REPO_ROOT / "images" / "Inside Research",
            REPO_ROOT / "images" / "habitare",
            REPO_ROOT / "images" / "AI",
            REPO_ROOT / "images",
        ]
        excluded = {"Res", "Logos", "Hero", "Commercial", "AI"}
        projects = []
        seen = set()

        for root in roots[:3]:
            if not root.exists():
                continue
            for child in sorted(root.iterdir(), key=lambda item: item.name.lower()):
                if child.is_dir() and child.name not in excluded:
                    key = str(child.resolve())
                    if key not in seen:
                        seen.add(key)
                        projects.append((child.name, child))

        personal_root = REPO_ROOT / "images"
        for child in sorted(personal_root.iterdir(), key=lambda item: item.name.lower()):
            if child.is_dir() and child.name not in {"Res", "Logos", "Hero", "Inside Research", "habitare", "AI", "Commercial"}:
                key = str(child.resolve())
                if key not in seen:
                    seen.add(key)
                    projects.append((child.name, child))

        return projects

    def choose_folder(self):
        path = filedialog.askdirectory(parent=self.root, title="Seleziona la cartella della galleria")
        if not path:
            return
        folder = Path(path)
        if not folder.is_dir():
            return
        label = folder.name
        self.project_paths.append((label, folder))
        self.project_combo["values"] = [name for name, _path in self.project_paths]
        self.project_combo.set(label)
        self.destination = folder
        self.load_project()

    def load_project(self):
        label = self.project_combo.get()
        selected = next((path for name, path in self.project_paths if name == label), None)
        if selected is None:
            return
        self.destination = selected
        names = self.read_order()
        if names:
            paths = [selected / name for name in names]
        else:
            paths = sorted(
                (path for path in selected.iterdir() if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS),
                key=lambda path: path.name.lower(),
            )

        self.items = [path for path in paths if path.is_file() and path.suffix.lower() in IMAGE_EXTENSIONS]
        self.selected_indices.clear()
        self.selection_anchor = None
        self.thumb_cache.clear()
        self.canvas.yview_moveto(0)
        existing_names = [path.name for path in self.items]
        prefix = common_prefix(existing_names)
        self.prefix_entry.delete(0, "end")
        self.prefix_entry.insert(0, prefix)
        if self.items:
            extension = self.items[0].suffix.lower()
            self.extension_entry.delete(0, "end")
            self.extension_entry.insert(0, extension)
        self.draw_cards()
        self.status.configure(text=str(selected))

    def read_order(self):
        if self.destination is None:
            raise RuntimeError("Nessuna cartella della galleria selezionata")
        order_file = self.destination / "gallery-order.txt"
        if not order_file.exists():
            return []
        return [
            line.strip()
            for line in order_file.read_text(encoding="utf-8").splitlines()
            if line.strip() and not line.lstrip().startswith("#")
        ]

    def add_photos(self):
        if self.destination is None:
            messagebox.showwarning("Nessuna galleria", "Seleziona prima una galleria.")
            return
        paths = filedialog.askopenfilenames(
            parent=self.root,
            title="Aggiungi fotografie",
            filetypes=[("Immagini", "*.jpg *.jpeg *.png *.webp *.tif *.tiff"), ("Tutti i file", "*.*")],
        )
        added = 0
        for path_text in paths:
            path = Path(path_text)
            if path.suffix.lower() in IMAGE_EXTENSIONS:
                if path not in self.items:
                    self.items.append(path)
                    added += 1
        self.draw_cards()
        self.status.configure(text=f"Aggiunte {added} fotografie")

    def remove_selected(self):
        if not self.selected_indices:
            return
        count = len(self.selected_indices)
        self.items = [item for index, item in enumerate(self.items) if index not in self.selected_indices]
        self.selected_indices.clear()
        self.selection_anchor = None
        self.draw_cards()
        self.status.configure(text=f"Rimosse dall'anteprima: {count} foto")

    def select_all(self):
        self.selected_indices = set(range(len(self.items)))
        self.selection_anchor = 0 if self.items else None
        self.draw_cards()

    def select_all_shortcut(self, event):
        if isinstance(event.widget, (tk.Entry, ttk.Entry, ttk.Combobox, tk.Text)):
            return
        self.select_all()
        return "break"

    def move_selected(self, offset):
        if not self.selected_indices:
            return
        indices = sorted(self.selected_indices, reverse=offset > 0)
        for index in indices:
            target = index + offset
            if 0 <= target < len(self.items) and target not in self.selected_indices:
                self.items[index], self.items[target] = self.items[target], self.items[index]
                self.selected_indices.remove(index)
                self.selected_indices.add(target)
        self.selection_anchor = min(self.selected_indices)
        self.draw_cards()

    def start_drag(self, event, mode="single"):
        index = self.card_at(event.x, event.y)
        self.drag_origin = (event.x, event.y)
        self.dragging = False
        self.drop_target = None
        self.collapse_selection_on_release = False
        if index is None:
            if mode == "single":
                self.selected_indices.clear()
                self.selection_anchor = None
        elif mode in ("range", "add-range"):
            anchor = self.selection_anchor if self.selection_anchor is not None else index
            selection = set(range(min(anchor, index), max(anchor, index) + 1))
            if mode == "range":
                self.selected_indices = selection
            else:
                self.selected_indices.update(selection)
            self.selection_anchor = anchor
        elif mode == "toggle":
            if index in self.selected_indices:
                self.selected_indices.remove(index)
            else:
                self.selected_indices.add(index)
            self.selection_anchor = index
        elif index in self.selected_indices:
            self.collapse_selection_on_release = True
        else:
            self.selected_indices = {index}
            self.selection_anchor = index
        self.drag_start = index if index in self.selected_indices else None
        self.draw_cards()

    def drag_motion(self, event):
        if self.drag_start is None or self.drag_origin is None:
            return
        if not self.dragging:
            dx = event.x - self.drag_origin[0]
            dy = event.y - self.drag_origin[1]
            if dx * dx + dy * dy < 36:
                return
            self.dragging = True
            for index in self.selected_indices:
                self.canvas.itemconfigure(f"frame-{index}", outline="#b0b9ae", width=2)

        position = self.drop_position(event.x, event.y)
        self.drop_target = position[0] if position is not None else None
        self.canvas.delete("drop-indicator")
        if position is not None:
            _, marker_x, marker_y = position
            _, card_height, _, _ = self.card_layout()
            self.canvas.create_line(marker_x, marker_y + 8, marker_x, marker_y + card_height - 8,
                                    fill="#658c73", width=4, capstyle="round", tags="drop-indicator")

        self.canvas.delete("drag-preview")
        x = self.canvas.canvasx(event.x)
        y = self.canvas.canvasy(event.y)
        self.canvas.create_rectangle(x - 76, y - 61, x + 84, y + 71, fill="#7e8d80", outline="", tags="drag-preview")
        self.canvas.create_rectangle(x - 80, y - 65, x + 80, y + 65, fill="#ffffff", outline="#658c73", width=2, tags="drag-preview")
        thumb = self.thumbnail(self.items[self.drag_start])
        if thumb:
            self.canvas.create_image(x, y, image=thumb, tags="drag-preview")
        else:
            self.canvas.create_text(x, y, text="Anteprima non disponibile", fill="#777e77", tags="drag-preview")
        if len(self.selected_indices) > 1:
            self.canvas.create_oval(x + 54, y - 64, x + 80, y - 38, fill="#304c3f", outline="", tags="drag-preview")
            self.canvas.create_text(x + 67, y - 51, text=str(len(self.selected_indices)),
                                    fill="#ffffff", font=("Helvetica", 10, "bold"), tags="drag-preview")
        self.canvas.tag_raise("drop-indicator")

    def finish_drag(self, event):
        if self.drag_start is None:
            return
        position = self.drop_position(event.x, event.y) if self.dragging else None
        if position is not None:
            slot = position[0]
            indices = sorted(self.selected_indices)
            target = slot - sum(index < slot for index in indices)
            selected = [self.items[index] for index in indices]
            remaining = [item for index, item in enumerate(self.items) if index not in self.selected_indices]
            self.items = remaining[:target] + selected + remaining[target:]
            self.selected_indices = set(range(target, target + len(selected)))
            self.selection_anchor = target
            self.status.configure(text=f"Spostate {len(selected)} foto dalla posizione {target + 1}")
        elif not self.dragging and self.collapse_selection_on_release:
            self.selected_indices = {self.drag_start}
            self.selection_anchor = self.drag_start
        self.drag_start = None
        self.drag_origin = None
        self.dragging = False
        self.drop_target = None
        self.collapse_selection_on_release = False
        self.draw_cards()

    def scroll_gallery(self, event):
        self.canvas.yview_scroll(-int(event.delta), "units")

    def card_layout(self):
        card_width = 194
        card_height = 190
        gap = 16
        columns = max(1, int((self.canvas.winfo_width() - gap) / (card_width + gap)))
        return card_width, card_height, gap, columns

    def card_at(self, x, y):
        card_width, card_height, gap, columns = self.card_layout()
        x = self.canvas.canvasx(x) - gap
        y = self.canvas.canvasy(y) - gap
        if x < 0 or y < 0:
            return None
        column = int(x // (card_width + gap))
        row = int(y // (card_height + gap))
        if column >= columns or x % (card_width + gap) >= card_width or y % (card_height + gap) >= card_height:
            return None
        index = row * columns + column
        return index if index < len(self.items) else None

    def drop_position(self, x, y):
        if not (0 <= x < self.canvas.winfo_width() and 0 <= y < self.canvas.winfo_height()):
            return None
        card_width, card_height, gap, columns = self.card_layout()
        x = self.canvas.canvasx(x)
        y = self.canvas.canvasy(y)
        row = int(max(0, y - gap / 2) // (card_height + gap))
        row_start = row * columns
        if row_start >= len(self.items):
            return None
        row_count = min(columns, len(self.items) - row_start)
        column = int((x - gap + card_width / 2 + gap) // (card_width + gap))
        column = max(0, min(column, row_count))
        marker_x = gap + column * (card_width + gap) - gap / 2
        marker_y = gap + row * (card_height + gap)
        return row_start + column, marker_x, marker_y

    def thumbnail(self, path):
        if path not in self.thumb_cache:
            try:
                with Image.open(path) as image:
                    image.thumbnail((144, 116), Image.Resampling.LANCZOS)
                    self.thumb_cache[path] = ImageTk.PhotoImage(image)
            except (OSError, ValueError, tk.TclError) as error:
                logging.warning("Impossibile caricare l'anteprima %s: %s", path, error)
                self.thumb_cache[path] = None
        return self.thumb_cache[path]

    def draw_cards(self):
        self.canvas.delete("all")
        card_width, card_height, gap, columns = self.card_layout()
        selection = f"  ·  {len(self.selected_indices)} selezionate" if self.selected_indices else ""
        self.gallery_title.configure(text=f"Le tue foto  ·  {len(self.items)}{selection}")

        for index, path in enumerate(self.items):
            column = index % columns
            row = index // columns
            x = gap + column * (card_width + gap)
            y = gap + row * (card_height + gap)

            thumb = self.thumbnail(path)

            tag = f"card-{index}"
            selected = index in self.selected_indices
            self.canvas.create_rectangle(x, y, x + card_width, y + card_height, fill="#ffffff",
                                         outline="#658c73" if selected else "#d5d9d1",
                                         width=2 if selected else 1, tags=(tag, f"frame-{index}"))
            if thumb:
                self.canvas.create_image(x + card_width / 2, y + 70, image=thumb, tags=(tag,))
            else:
                self.canvas.create_text(x + card_width / 2, y + 70, text="Anteprima\nnon disponibile",
                                        fill="#777e77", tags=(tag,))

            label = path.name
            if len(label) > 24:
                label = label[:21] + "..."
            self.canvas.create_text(x + 12, y + 151, text=f"{index + 1:02d}", anchor="w",
                                    fill="#658c73", font=("Helvetica", 11, "bold"), tags=(tag,))
            self.canvas.create_text(x + 12, y + 171, text=label, anchor="w",
                                    fill="#444c45", font=("Helvetica", 10), tags=(tag,))

        rows = max(1, (len(self.items) + columns - 1) // columns)
        height = rows * (card_height + gap) + gap
        self.canvas.configure(scrollregion=(0, 0, max(1, self.canvas.winfo_width()), height))
        if not self.items:
            self.canvas.create_text(32, 40, text="Nessuna foto ancora", anchor="w",
                                    fill="#657267", font=("Helvetica", 16, "bold"))
            self.canvas.create_text(32, 68, text="Aggiungi le tue immagini per iniziare.",
                                    anchor="w", fill="#89928a", font=("Helvetica", 12))

    def save_order_only(self):
        if self.destination is None:
            return
        names = [path.name for path in self.items]
        if any(path.parent.resolve() != self.destination.resolve() for path in self.items):
            messagebox.showwarning(
                "Fotografie esterne",
                "La funzione 'Solo salva ordine' non copia foto esterne. Usa 'Esporta e rinomina'.",
            )
            return
        (self.destination / "gallery-order.txt").write_text(
            "\n".join(names) + ("\n" if names else ""),
            encoding="utf-8",
        )
        self.status.configure(text="Ordine salvato in gallery-order.txt")
        messagebox.showinfo("Ordine salvato", "Il nuovo ordine è stato salvato.")

    def export_gallery(self):
        if self.destination is None:
            messagebox.showwarning("Nessuna galleria", "Seleziona prima una galleria.")
            return
        if not self.items:
            messagebox.showwarning("Galleria vuota", "Aggiungi almeno una fotografia.")
            return
        prefix = self.prefix_entry.get().strip()
        try:
            start = int(self.start_entry.get().strip())
            digits = max(0, int(self.digits_entry.get().strip()))
        except ValueError:
            messagebox.showerror("Valori non validi", "Inizia da e Cifre devono essere numeri interi.")
            return

        extension = self.extension_entry.get().strip().lower()
        if not extension.startswith("."):
            extension = "." + extension
        if extension not in IMAGE_EXTENSIONS:
            messagebox.showerror("Estensione non valida", "Usa jpg, jpeg, png, webp, tif o tiff.")
            return

        confirm = messagebox.askyesno(
            "Conferma esportazione",
            "Tutte le foto attive verranno copiate nella cartella selezionata,\n"
            "rinominate in sequenza. Le immagini esistenti nella cartella verranno sostituite\n"
            "dalle foto presenti nell'anteprima, indipendentemente dalla selezione.\n"
            "Le immagini saranno ridotte a un massimo di 800 KB.",
        )
        if not confirm:
            return

        staged = Path(tempfile.mkdtemp(prefix="gallery-manager-"))
        staged_files = []
        try:
            for index, source in enumerate(self.items):
                number = str(start + index).zfill(digits) if digits > 0 else str(start + index)
                name = f"{prefix}{number}{extension}"
                staged_path = staged / name
                compress_image(source, staged_path, FORMATS_BY_EXTENSION[extension])
                staged_files.append(staged_path)

            for existing in sorted(self.destination.iterdir()):
                if (
                    existing.is_file()
                    and existing.suffix.lower() in IMAGE_EXTENSIONS
                ):
                    existing.unlink()

            for staged_path in staged_files:
                shutil.copy2(staged_path, self.destination / staged_path.name)

            names = [path.name for path in staged_files]
            (self.destination / "gallery-order.txt").write_text(
                "\n".join(names) + ("\n" if names else ""),
                encoding="utf-8",
            )

            self.items = [self.destination / name for name in names]
            self.thumb_cache.clear()
            self.selected_indices.clear()
            self.selection_anchor = None
            self.draw_cards()
            self.status.configure(text=f"Esportate {len(names)} fotografie")
            messagebox.showinfo("Esportazione completata", f"Esportate {len(names)} fotografie in:\n{self.destination}")
        except Exception as error:
            messagebox.showerror("Errore durante l'esportazione", str(error))
        finally:
            shutil.rmtree(staged, ignore_errors=True)


def main():
    root = tk.Tk()
    GalleryManager(root)
    root.mainloop()


if __name__ == "__main__":
    main()
