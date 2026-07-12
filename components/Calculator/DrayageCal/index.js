import { Steps } from "antd";
import React, { useState } from "react";
import Pay from "../Pay/Pay";
import DrayageDetail from "./DrayageDetail";
import DrayageStepOne from "./DrayageStepOne";
import Thankyou from "../Thankyou";
import { useStateValue } from "../../../context/GlobalContextProvider";
const DrayageCal = ({ user }) => {
  const [{ drayageData, current }, dispatch] = useStateValue();
  const [isThank, setThank] = useState(false);
  return (
    <div>
      {isThank ? (
        <Thankyou />
      ) : (
        <>
          <div style={{ marginInline: "1rem" }}>
            <Steps
              labelPlacement="vertical"
              current={current}
              style={{ marginBlock: "2rem" }}
              onChange={(e) =>
                e === 0 ? dispatch({ type: "SET_CURRENT", current: e }) : null
              }
            >
              <Steps.Step title="Enter Load" />
              <Steps.Step title="Review Rate" />
              <Steps.Step title="Place Order" />
            </Steps>
          </div>
          {current === 0 ? (
            <DrayageStepOne user={user} />
          ) : current === 1 ? (
            <DrayageDetail
              data={drayageData}
              pref={1}
              setThank={setThank}
              user={user}
            />
          ) : (
            <Pay
              isDryage={true}
              pref={1}
              data={drayageData}
              setThank={setThank}
              user={user}
            />
          )}
        </>
      )}
    </div>
  );
};

export default DrayageCal;
