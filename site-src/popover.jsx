// Adapted from shadcn/ui's new-york-v4 Popover (see LICENSE-shadcn).
// The site uses scoped CSS and the individual Radix primitive package.
import * as Primitive from "@radix-ui/react-popover";

export const Popover = Primitive.Root;
export const PopoverClose = Primitive.Close;
export const PopoverAnchor = Primitive.Anchor;

export function PopoverContent({ align = "center", sideOffset = 4, ...props }) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className="state-card"
        {...props}
      />
    </Primitive.Portal>
  );
}

export function PopoverHeader(props) {
  return <div data-slot="popover-header" {...props} />;
}
export function PopoverTitle(props) {
  return <h3 data-slot="popover-title" {...props} />;
}
export function PopoverDescription(props) {
  return <p data-slot="popover-description" {...props} />;
}
