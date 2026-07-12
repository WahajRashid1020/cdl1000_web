import React from "react";
import { Drawer } from "antd";
const RightDrawer = ({
  visibleDrawer,
  setVisibleDrawer,
  ...props
}) => {
  return (
    <div>
      <Drawer
        // title="    "
        placement="right"
        width={375}
        closable={false}
        onClose={() => setVisibleDrawer(false)}
        visible={visibleDrawer}
      >
        {props.children}
      </Drawer>
    </div>
  );
};

export default RightDrawer;
