import {
  UIConfigProvider,
  UIProvider,
  type ButtonProps,
} from "@jamsr-ui/react";

type Props = {
  children: React.ReactNode;
};

const getButtonClassName = (variant: ButtonProps["variant"]) => {
  switch (variant) {
    case "outlined":
      return "bg-[#ffffff0d] text-[#ffffff80] border-1 border-[#ffffff1a] backdrop-blur-[10px]";
    default:
      return "bg-white text-background";
  }
};

export const AppProvider: React.FC<Props> = ({ children }) => {
  return (
    <UIProvider>
      <UIConfigProvider
        //
        button={{
          radius: "full",
          size: "lg",
          props: ({ variant }) => {
            const buttonClassName = getButtonClassName(variant);
            return {
              className: `font-normal ${buttonClassName}`,
            };
          },
        }}
        //
        header={{
          className:
            "flex h-[60px] max-w-[90%] bg-[rgba(255, 255, 255, 0.05)] backdrop-blur-[10px] lg:max-w-screen-lg absolute rounded-full border border-[#ffffff1a] top-10 container  justify-between px-6",
        }}
        //
        link={{
          className: "text-foreground text-md hover:text-foreground/80",
        }}
      >
        {children}
      </UIConfigProvider>
    </UIProvider>
  );
};
