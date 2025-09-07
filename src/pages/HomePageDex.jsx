import React from "react";
import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import DashBoardLayerDex from "../components/DashBoardLayerDex";

const HomePageDex = () => {
  return (
    <>
      <MasterLayout>
        <Breadcrumb title="Networks" />
        <DashBoardLayerDex />
      </MasterLayout>
    </>
  );
};

export default HomePageDex;
