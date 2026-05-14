"use client";

import { MouseEvent, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Code,
  Link as LinkIcon,
  Undo2,
  Redo2,
  Eraser,
} from "lucide-react";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  minHeight?: string;
}

function toHtml(value: string): string {
  if (!value) return "";
  const looksLikeHtml = /<\/?[a-z][\s\S]*>/i.test(value);
  return looksLikeHtml ? value : value.replace(/\n/g, "<br>");
}

export function RichTextEditor({ value, onChange, placeholder, className, minHeight }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);

  const syncValue = () => {
    const editor = editorRef.current;
    if (!editor) return;
    onChange(editor.innerHTML);
    const isEmpty = editor.textContent?.trim().length === 0;
    editor.setAttribute("data-empty", isEmpty ? "true" : "false");
  };

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    const incoming = toHtml(value);
    if (editor.innerHTML !== incoming) {
      editor.innerHTML = incoming;
    }
    const isEmpty = editor.textContent?.trim().length === 0;
    editor.setAttribute("data-empty", isEmpty ? "true" : "false");
  }, [value]);

  const preserveSelection = (event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
  };

  const runCommand = (
    command:
      | "bold"
      | "italic"
      | "underline"
      | "strikeThrough"
      | "insertUnorderedList"
      | "insertOrderedList"
      | "formatBlock"
      | "createLink"
      | "unlink"
      | "undo"
      | "redo"
      | "removeFormat"
      | "clearFormatting",
    valueArg?: string
  ) => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();

    if (command === "createLink") {
      const url = window.prompt("Enter URL", "https://");
      if (!url) return;
      document.execCommand("createLink", false, url);
    } else if (command === "clearFormatting") {
      const plain = (editor.textContent ?? "").trim();
      editor.innerHTML = plain
        ? plain
            .split(/\n+/)
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => `<p>${line.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>`)
            .join("")
        : "";
    } else if (command === "formatBlock") {
      document.execCommand("formatBlock", false, valueArg ?? "<p>");
    } else {
      document.execCommand(command, false, valueArg);
    }

    syncValue();
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex flex-wrap items-center gap-1 rounded-md border border-slate-800 bg-zinc-900/60 p-1">
        <select
          defaultValue="p"
          onChange={(e) => {
            const map: Record<string, string> = {
              p: "<p>",
              h2: "<h2>",
              h3: "<h3>",
            };
            runCommand("formatBlock", map[e.target.value] ?? "<p>");
          }}
          className="h-8 rounded-md border border-slate-700 bg-zinc-950 px-2 text-xs text-slate-200"
          aria-label="Text style"
        >
          <option value="p">Paragraph</option>
          <option value="h2">Heading 2</option>
          <option value="h3">Heading 3</option>
        </select>

        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("bold")}>
          <Bold className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("italic")}>
          <Italic className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("underline")}>
          <Underline className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("strikeThrough")}>
          <Strikethrough className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("insertUnorderedList")}>
          <List className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("insertOrderedList")}>
          <ListOrdered className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("formatBlock", "<blockquote>")}>
          <Quote className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("formatBlock", "<pre>")}>
          <Code className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("createLink")}>
          <LinkIcon className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("unlink")}>
          <Eraser className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("undo")}>
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button type="button" size="icon" variant="ghost" className="h-8 w-8" onMouseDown={preserveSelection} onClick={() => runCommand("redo")}>
          <Redo2 className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="h-8 px-2 text-xs"
          onMouseDown={preserveSelection}
          onClick={() => runCommand("clearFormatting")}
        >
          Clear
        </Button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        onInput={syncValue}
        className={cn(
          "rounded-md border border-slate-800 bg-zinc-950 px-3 py-2 text-slate-100",
          "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary",
          "max-w-none [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:border-l-2 [&_blockquote]:border-slate-600 [&_blockquote]:pl-3 [&_a]:underline [&_a]:text-blue-400",
          "data-[empty=true]:before:content-[attr(data-placeholder)] data-[empty=true]:before:text-slate-600 data-[empty=true]:before:pointer-events-none",
          minHeight ?? "min-h-[120px]"
        )}
      />
    </div>
  );
}
