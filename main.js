import tkinter as tk
from tkinter import messagebox
from datetime import datetime

class KeyLoggerApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Input Logger (In-App Only)")

        self.log_enabled = True
        self.has_focus = True

        self.text = tk.Text(root, width=60, height=20)
        self.text.pack(padx=10, pady=10)

        self.status = tk.Label(root, text="Focused: logging enabled") 
        self.status.pack(pady=(0, 10))

        # Bind key events to this window
        root.bind("<KeyPress>", self.on_key_press)

        # Track focus so we only log when active
        root.bind("<FocusIn>", self.on_focus_in)
        root.bind("<FocusOut>", self.on_focus_out)

    def on_focus_in(self, event):
        self.has_focus = True
        self.status.config(text="Focused: logging enabled")

    def on_focus_out(self, event):
        self.has_focus = False
        self.status.config(text="Not focused: logging paused")

    def on_key_press(self, event):
        if not (self.log_enabled and self.has_focus):
            return

        timestamp = datetime.now().strftime("%H:%M:%S.%f")[:-3]

        # event.char is empty for special keys
        key_display = event.char if event.char else f"[{event.keysym}]"

        line = f"{timestamp}  {key_display}\n"
        self.text.insert(tk.END, line)
        self.text.see(tk.END)

if __name__ == "__main__":
    root = tk.Tk()
    app = KeyLoggerApp(root)
    root.mainloop()

#
