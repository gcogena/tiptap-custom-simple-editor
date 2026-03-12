import { useTiptapEditor } from "@/hooks/use-tiptap-editor"
import { isExtensionAvailable } from "@/lib/tiptap-utils";
import type { Editor } from "@tiptap/core";

export interface UseColorDropdownMenuConfig {
  editor?: Editor | null,
}

export function shouldEnableDropdown(editor: Editor | null): boolean {
  if (!editor || !editor.isEditable) return false
  if (!isExtensionAvailable(editor, "text-style")) return false
  return true;
}

export function useColorDropdownMenu(config : UseColorDropdownMenuConfig) {
    const {editor: providedEditor,} = config

    const { editor } = useTiptapEditor(providedEditor)
    const isEnabled = shouldEnableDropdown(editor);

    return {
        isEnabled
    }
}
