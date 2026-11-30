// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
import { Navigate, Route, Routes } from "react-router-dom";
import { ToastProvider } from "./context/ToastContext";
import Page1 from "./pages/Page1";
import ProductFormPage from "./pages/ProductFormPage";

export default function App() {
    return (
        <ToastProvider>
            <Routes>
                <Route path="/" element={<Navigate to="/products" replace />} />
                <Route path="/products" element={<Page1 />} />
                <Route path="/products/new" element={<ProductFormPage />} />
                <Route path="/products/:id/edit" element={<ProductFormPage />} />
                <Route path="*" element={<Navigate to="/products" replace />} />
            </Routes>
        </ToastProvider>
    );
}
