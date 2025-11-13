import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Test = () => {
  return (
    <div>
      <Card className="bg-amber-400 max-w-xs">
        <CardHeader>
          <CardTitle>Example Card</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is content inside a card.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Test;
