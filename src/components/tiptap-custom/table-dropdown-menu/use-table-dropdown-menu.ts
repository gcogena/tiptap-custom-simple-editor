import { useTiptapEditor } from "@/hooks/use-tiptap-editor"
import { isExtensionAvailable } from "@/lib/tiptap-utils";
import type { Editor } from "@tiptap/core";

export interface UseTableDropdownMenuConfig {
  editor?: Editor | null,
}

export function shouldEnableDropdown(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false
  if (!isExtensionAvailable(editor, "table")) return false
  return true;
}

export function useTableDropdownMenu(config : UseTableDropdownMenuConfig) {
    const {editor: providedEditor,} = config

    const { editor } = useTiptapEditor(providedEditor)
    const isEnabled = shouldEnableDropdown(editor);

    return {
        isEnabled
    }
}
