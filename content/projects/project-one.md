---
timestamp: "2026-11-15T00:00:00Z"
title: "Project One"
badge: "Venue or award"
featured: false
tags:
  - Verilog
  - Computer Architecture
summary: "A one-to-two sentence summary of the project and why it's interesting."
---

This is the write-up page for the project. Write it like a short blog post: why you built it, how it works, and what you learned.

## How it works

Markdown works here: **bold**, *italics*, [links](https://github.com/HAnnabathula23), lists, tables, images and code blocks with syntax highlighting.

```verilog
module counter (
  input  wire       clk,
  input  wire       rst,
  output reg  [3:0] count
);
  always @(posedge clk) begin
    if (rst) count <= 4'd0;
    else     count <= count + 4'd1;
  end
endmodule
```

Math works too, inline like $f = 1/T$ or as a block:

$$
P_{dynamic} = \alpha C V^2 f
$$

## What I learned

- A point
- Another point
