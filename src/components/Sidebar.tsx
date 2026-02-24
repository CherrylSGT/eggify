import { Layout, Menu } from "antd"
import styled from 'styled-components'
import { Logo, Discord, Logout, sizes,
    FilledHome, LineHome,
    FilledCalendar, LineCalendar,
    FilledMeal, LineMeal,
    FilledRecipe, LineRecipe,
    FilledGrocery, LineGrocery,
    FilledSettings, LineSettings,
    FilledHelp, LineHelp
} from "../assets/icons.ts"
import '../styles/Sidebar.css'
import {useState} from "react";
import {sidebarWidth} from "./AppLayout.tsx";

const StyledMenu = styled(Menu)`
    background: var(--color-mint);
    display: flex;
    flex-direction: column;
    gap: min(1.778vh, 1vw);

    
    .ant-menu-item {
        height: min(5.867vh, 3.3vw);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        overflow: visible;
    }
    && .ant-menu-item:hover {
        background: transparent !important;
    }
    
    .ant-menu-item-selected {
        background: transparent;
        color: var(--color-dark-green);
        position: relative;
        z-index: 1;
    }
    .ant-menu-item-selected::before {
        content: "";
        width: 5.7vw;
        height: 4vw;
        background: #fff;
        position: absolute;
        right: -10%;
        top: -23%;
        z-index: -1;
        border-radius: .5vw;
    }
    .ant-menu-item-selected::after {
        content: "";
        width: 1.4vw;
        height: 5.7vw;
        background: #fff;
        position: absolute;
        right: -10%;
        top: -48%;
        z-index: -1;
    }
    
    .ant-menu-title-content {
        text-align: center;
        margin-inline-start: 0 !important;
        line-height: min(3.556vh, 2vw);
    }
    .ant-menu-item-selected .ant-menu-title-content::before {
        content: "";
        width: min(2.489vh, 1.4vw);
        height: min(1.778vh, 1vw);
        background: var(--color-mint);
        position: absolute;
        right: -4.5%;
        bottom: -40%;
        z-index: 1;
        border-top-right-radius: 80%;
    }
    .ant-menu-item-selected .ant-menu-title-content::after {
        content: "";
        width: min(2.489vh, 1.4vw);
        height: min(1.778vh, 1vw);
        background: var(--color-mint);
        position: absolute;
        right: -4.5%;
        top: -55%;
        z-index: 1;
        border-bottom-right-radius: 80%;
    }
`
const StyledSider = styled(Layout.Sider)`
    height: min(100vh, 56.25vw);
    background: var(--color-mint);
    
    .ant-layout-sider-children {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    }
`

const sidebarBottomMenu = [
    {
        key: "discord",
        icon: <Discord size={sizes.small} />,
        label: "Discord",
    },
    {
        key: "logout",
        icon: <Logout size={sizes.small} />,
        label: "Logout",
    }
]

function Sidebar() {
    const [ selected, setSelected ] = useState("")
    const determineIcon = (filledIcon: React.ReactNode, lineIcon: React.ReactNode, key: string) => {
        if (selected === key) {
            return filledIcon
        } else {
             return lineIcon
        }
    }

    const navigationMenu = [
        {
            key: "home",
            icon: determineIcon(<FilledHome size={sizes.small} />, <LineHome size={sizes.small} />, "home"),
            label: "Home",
        },
        {
            key: "calender",
            icon: determineIcon(<FilledCalendar size={sizes.small} />, <LineCalendar size={sizes.small} />, "calender"),
            label: "Calendar",
        },
        {
            key: "meals",
            icon: determineIcon(<FilledMeal size={sizes.small} />, <LineMeal size={sizes.small} />, "meals"),
            label: "Meals",
        },
        {
            key: "recipes",
            icon: determineIcon(<FilledRecipe size={sizes.small} />, <LineRecipe size={sizes.small} />, "recipes"),
            label: "Recipes",
        },
        {
            key: "grocery",
            icon: determineIcon(<FilledGrocery size={sizes.small} />, <LineGrocery size={sizes.small} />, "grocery"),
            label: "Grocery",
        },
        {
            key: "settings",
            icon: determineIcon(<FilledSettings size={sizes.small} />, <LineSettings size={sizes.small} />, "settings"),
            label: "Settings",
        },
        {
            key: "help",
            icon: determineIcon(<FilledHelp size={sizes.small} />, <LineHelp size={sizes.small} />, "help"),
            label: "Help",
        },
    ]

    return (
        <StyledSider width={sidebarWidth}>
            <div className="top-menu">
                <div className="logo">
                    <Logo size={40} />
                </div>

                <StyledMenu
                    items={navigationMenu}
                    defaultSelectedKeys={["home"]}
                    onClick={(e) => setSelected(e.key)}
                />
            </div>

            <div className="bottom-menu">{
                sidebarBottomMenu.map(s => (
                    <div className="bottom-menu-item" key={s.key}>
                        {s.icon}
                        {s.label}
                    </div>
                ))
            }</div>
        </StyledSider>
    )
}

export default Sidebar;