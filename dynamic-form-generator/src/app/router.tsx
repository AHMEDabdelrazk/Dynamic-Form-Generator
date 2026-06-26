import { createBrowserRouter } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";
import UserLayout from "../layouts/UserLayout";
import FormsPage from "../pages/admin/FormsPage";
import HomePage from "../pages/user/HomePage";
import FormDetailsPage from "../pages/admin/FormDetailsPage";
import FieldBuilderPage from "../pages/admin/FieldBuilderPage";
import FormPage from "../pages/user/FormPage";

export const router = createBrowserRouter([
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <FormsPage />,
      },
      {
        path: "forms/:formId",
        element: <FormDetailsPage />,
      },
      {
        path: "forms/:formId/versions/:versionId",
        element: <FieldBuilderPage />,
      },
    ],
  },
  {
    path: "/",
    element: <UserLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "forms/:formId",
        element: <FormPage />,
      },
    ],
  },
]);
