import Studentfooter from "./Studentfooter";
import Studentheader from "./Studentheader";
import { Outlet } from "react-router-dom";

export default function StudentLayout() {
  return (
    <>
      <Studentheader />
      <Outlet />
      <Studentfooter />
    </>
  );
}