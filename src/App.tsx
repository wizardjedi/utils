import { BrowserRouter as Router, Navigate, Routes, Route } from "react-router-dom";
import Menu from "./components/Menu";
import SmppDecoderPage from "./pages/SmppDecoderPage";
import * as ROUTES from "./routes";
import HomePage from "./pages/HomePage";
import HexDumpPage from "./pages/HexDumpPage";
import EncodingsPage from "./pages/EncodingsPage";
import TestHexDumpPage from "./pages/test/TestHexDumpPage";

const App = () => (
    <Router basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <div className="app">
            <div className="app-body">
                <Menu />
                <main role="main" className="main">
                    <div className="container-fluid p-1">
                        <div className="card">
                            <div className="card-body">
                                <Routes>
                                    <Route path={ROUTES.PATH_HOME} element={<HomePage />} />
                                    <Route path={ROUTES.PATH_HEX_DUMP + "/*"} element={<HexDumpPage />} />
                                    <Route path={ROUTES.PATH_SMPP_DECODE + "/*"} element={<SmppDecoderPage />} />
                                    <Route path={ROUTES.PATH_ENCODING} element={<Navigate to={ROUTES.PATH_ENCODING_GSM} replace />} />
                                    <Route path={ROUTES.PATH_ENCODING + "/:encodingName"} element={<EncodingsPage />} />
                                    <Route path="/test/hexdump" element={<TestHexDumpPage />} />
                                </Routes>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    </Router>
);

export default App;
