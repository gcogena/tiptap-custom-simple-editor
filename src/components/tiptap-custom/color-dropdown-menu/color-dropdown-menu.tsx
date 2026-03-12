/* created by Graciel Ogena - 03/06/2026 */

// icon
import { Baseline } from 'lucide-react';
// ui
// import {
//   DropdownMenu,
//   DropdownMenuTrigger,
//   DropdownMenuContent,
//   DropdownMenuItem,
// } from "@/components/tiptap-ui-primitive/dropdown-menu"
// import { Card, CardBody } from "@/components/tiptap-ui-primitive/card"
// type
import { type UseColorDropdownMenuConfig, useColorDropdownMenu } from './use-color-dropdown-menu';
// hooks
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";
import { type ButtonProps } from "@/components/tiptap-ui-primitive/button";
//import { ChevronDownIcon } from "@/components/tiptap-icons/chevron-down-icon";
import { forwardRef } from "react";
import { Popover, PopoverContent, PopoverTrigger } from '@/components/tiptap-ui-primitive/popover';
import { ColorHighlightPopoverButton, ColorHighlightPopoverContent } from '@/components/tiptap-ui/color-highlight-popover/color-highlight-popover';


export interface ColorDropdownMenuProps extends Omit<ButtonProps, "type"> , UseColorDropdownMenuConfig {}

export const ColorDropdownMenu = forwardRef<HTMLButtonElement, ColorDropdownMenuProps>(
  ({editor: providedEditor}, ref) => {
    const { editor } = useTiptapEditor(providedEditor);
    //const { isEnabled } = useColorDropdownMenu({ editor });

    const colorOptions = [
        {
            label: "Black",
            value: "Black",
            colorValue: "#000000",
            border: "",
        },
        {
            label: "Red",
            value: "Red",
            colorValue: "#FF0000",
            border: "",
        },
        {
            label: "Blue",
            value: "Blue",
            colorValue: "#0000FF",
            border: "",
        },
        {
            label: "Green",
            value: "Green",
            colorValue: "#00FF00",
            border: "",
        },
    ]

    return (
    <Popover>
         {/* <Popover open={isOpen} onOpenChange={setIsOpen}> */}
      <PopoverTrigger asChild>
        <ColorHighlightPopoverButton
        //   disabled={!canColorHighlight}
        //   data-active-state={isActive ? "on" : "off"}
        //   data-disabled={!canColorHighlight}
        //   aria-pressed={isActive}
        //   aria-label={label}
        //   tooltip={label}
        //   {...props}
        >
          <Baseline className="tiptap-button-icon" />
        </ColorHighlightPopoverButton>
      </PopoverTrigger>
      <PopoverContent aria-label="Highlight colors">
        <ColorHighlightPopoverContent
          editor={editor}
          colors={colorOptions}
          //useColorValue={useColorValue}
        />
      </PopoverContent>
    </Popover>
  )
    

})

ColorDropdownMenu.displayName = "ColorDropdownMenu"
