/* eslint-disable @typescript-eslint/no-unused-vars */
import type React from "react";

import { useState } from "react";

import { Plus, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ChildItem {
  id: string;
  value: string;
}

interface ParentItem {
  id: string;
  value: string;
  children: ChildItem[];
}


// * REQUIREMENTS:
// * 1. Create a form with parent-child relationship (2 levels only)
// * 2. Parents can have multiple children
// * 3. Children cannot have children (no nesting beyond 2 levels)
// * 4. Dynamic add/remove functionality for both parents and children
// * 5. When a parent is deleted, all its children are deleted too
// * 6. Form should handle state management properly

export default function DynamicForm() {
  const [parents, setParents] = useState<ParentItem[]>([
    {
      id: "1",
      value: "",
      children: [],
    },
  ]);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const addParent = () => {
      setParents((prev) => [
          ...prev,
          {
              id: generateId(),
              value: "",
              children: [],
          },
      ]);
  };

  const removeParent = () => {
    setParents((prev) => prev.slice(0, -1));
  };

  const updateParentValue = (parentId: string, newValue: string) => {
    setParents((prev) =>
      prev.map((parent) =>
        parent.id === parentId ? { ...parent, value: newValue } : parent
      )
    );
  };

  const addChild = (parentId: string) => {
    setParents((prev) =>
      prev.map((parent) =>
        parent.id === parentId
          ? {
              ...parent,
              children: [
                ...parent.children,
                {
                  id: generateId(),
                  value: "",
                },
              ],
            }
          : parent
      )
    );
  };

  const removeChild = (parentId: string, childId: string) => {
    setParents((prev) =>
      prev.map((parent) =>
        parent.id === parentId
          ? {
              ...parent,
              children: parent.children.filter((child) => child.id !== childId),
            }
          : parent
      )
    );
  };

  const updateChildValue = (parentId: string, childId: string, newValue: string) => {
    setParents((prev) =>
      prev.map((parent) =>
        parent.id === parentId
          ? {
              ...parent,
              children: parent.children.map((child) =>
                child.id === childId ? { ...child, value: newValue } : child
              ),
            }
          : parent
      )
    );
  };

  const handleSubmit = () => {
    console.log("Form submitted:", parents);
  };

  const resetForm = () => {};

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        {parents.map((parent, parentIndex) => (
          <Card key={parent.id} className="relative">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">
                  Parent {parentIndex + 1}
                </CardTitle>
                {parents.length > 1 && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={() => removeParent()}
                    className="p-0 w-8 h-8"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <Input
                  placeholder={`Enter parent ${parentIndex + 1} value 66`}
                  value={parent.value}
                  onChange={(e) => updateParentValue(parent.id, e.target.value)}
                  className="flex-1"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => addChild(parent.id)}
                  className="px-3 h-10"
                >
                  <Plus className="mr-1 w-4 h-4" />
                  Add Child
                </Button>
              </div>

              {parent.children.length > 0 && (
                <div className="space-y-2 ml-6 pl-4 border-muted border-l-2">
                  <h4 className="font-medium text-muted-foreground text-sm">
                    Children ({parent.children.length})
                  </h4>
                  {parent.children.map((child, childIndex) => (
                    <div key={child.id} className="flex items-center gap-2">
                      <Input
                        placeholder={`Child ${childIndex + 1} value`}
                        value={child.value}
                        onChange={(ev) => updateChildValue(parent.id, child.id, ev.target.value)}
                        className="flex-1"
                        size={16}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeChild(parent.id, child.id)}
                        className="p-0 w-8 h-8 text-destructive hover:text-destructive"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={addParent}
          className="bg-transparent min-w-[140px]"
        >
          <Plus className="mr-2 w-4 h-4" />
          Add Parent
        </Button>

        <Button
          type="button"
          variant="secondary"
          onClick={resetForm}
          className="min-w-[140px]"
        >
          Reset Form
        </Button>

        <Button   onClick={handleSubmit} className="min-w-[140px]">
          Submit Form
        </Button>
      </div>

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="text-lg">Current Form Data</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-muted p-4 rounded-md overflow-auto text-sm">
            {JSON.stringify(parents, null, 2)}
          </pre>
        </CardContent>
      </Card>
    </form>
  );
}
