import { Header, Sidebar } from "./exportComponents.ts";
import { Layout } from "antd";
import styled from "styled-components";

export const sidebarWidth = 120

const StyledLayout = styled(Layout)`
    .ant-layout {
        width: min(177.778vh, 100vw);
        
        .ant-layout-header {
            width: calc(100% - ${sidebarWidth}px);
            position: fixed;
            top: 0
        }
        
        .ant-layout-content {
            width: calc(100% - ${sidebarWidth}px);
            height: calc(100% - 6vw);
            position: fixed;
            top: 10%;
            overflow: auto;
            scrollbar-width: none;
        }
    }
`

function AppLayout({ children }: { children: ReactNode }) {
    return (
        <StyledLayout className="app">
            <Sidebar />
            <Layout style={{ backgroundColor: "#fff" }}>
                <Header />
                { children }
            </Layout>
        </StyledLayout>
    )
}

export default AppLayout;