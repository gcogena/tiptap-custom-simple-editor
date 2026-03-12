/* created by Graciel Ogena - 03/06/2026 */

// icon
import { Table as TableIcon } from 'lucide-react';
// ui
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/tiptap-ui-primitive/dropdown-menu"
import { Card, CardBody } from "@/components/tiptap-ui-primitive/card"
// type
import { type UseTableDropdownMenuConfig, useTableDropdownMenu } from './use-table-dropdown-menu';
// hooks
import { useTiptapEditor } from "@/hooks/use-tiptap-editor";
import { Button, type ButtonProps } from "@/components/tiptap-ui-primitive/button";
import { ChevronDownIcon } from "@/components/tiptap-icons/chevron-down-icon";
import { forwardRef } from "react";


export interface TableDropdownMenuProps extends Omit<ButtonProps, "type"> , UseTableDropdownMenuConfig {}

export const TableDropdownMenu = forwardRef<HTMLButtonElement, TableDropdownMenuProps>(
  ({editor: providedEditor}, ref) => {
    const { editor } = useTiptapEditor(providedEditor);
    const { isEnabled } = useTableDropdownMenu({ editor });

    const tableOptions = [
        {
            key: 1,
            label: "Add Table",
            fxn: () => {editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
        },
        {
            key: 2,
            label: "Add Column",
            fxn: () => {editor?.chain().focus().addColumnAfter().run()}
        },
        {
            key: 3,
            label: "Add Row",
            fxn: () => {editor?.chain().focus().addRowAfter().run()}
        },
        { key: 4},
        {
            key: 5,
            label: "Delete Table",
            fxn: () => {editor?.chain().focus().deleteTable().run()}
        },
        {
            key: 6,
            label: "Delete Column",
            fxn: () => {editor?.chain().focus().deleteColumn().run()}
        },
        {
            key: 7,
            label: "Delete Row",
            fxn: () => {editor?.chain().focus().deleteRow().run()}
        },
        { key: 8 },
        {
            key: 9,
            label: "Merge Cells",
            fxn: () => {editor?.chain().focus().mergeCells().run()}
        },
        {
            key: 10,
            label: "Split Cell",
            fxn: () => {editor?.chain().focus().splitCell().run()}
        }
    ]

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    role="button"
                    disabled={!isEnabled}
                    data-disabled={!isEnabled}
                    tabIndex={-1}
                    ref={ref}
                >
                    <TableIcon className="tiptap-button-icon"/>
                    <ChevronDownIcon className="tiptap-button-dropdown-small" />
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent>
                <Card>
                    <CardBody>
                        {tableOptions.map((option) => (
                            !option.label ?
                            <hr className='h-2 bg-gray-400'/>
                            :
                            <DropdownMenuItem key={`table-${option.key}`} asChild>
                            <Button
                                className="w-100"
                                type="button"
                                variant="ghost"
                                onClick={option.fxn}
                                style={{ textAlign:"left" }}
                            >{option.label}
                            </Button>
                            </DropdownMenuItem>
                        ))}
                    </CardBody>
                </Card>
            </DropdownMenuContent>
        </DropdownMenu>
    )
})

TableDropdownMenu.displayName = "TableDropdownMenu"
