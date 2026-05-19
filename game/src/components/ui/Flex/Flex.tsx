import React from 'react';

interface FlexProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  children?: React.ReactNode;
}

export const Flex = ({
  direction = 'row',
  alignItems = 'stretch',
  justifyContent = 'flex-start',
  children,
  style,
  ...props
}: FlexProps) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: direction,
        alignItems,
        justifyContent,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};
