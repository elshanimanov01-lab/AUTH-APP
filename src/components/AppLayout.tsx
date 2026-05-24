import { Outlet } from "react-router-dom";
import { UserMenu } from "./UserMenu";

export function AppLayout() {
    return (
        <div className="app-layout">
            <UserMenu />
            <div className="app-layout__main">
                <Outlet />
            </div>
        </div>
    )
}