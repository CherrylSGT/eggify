import { Layout, Typography } from "antd"
import styles from '../styles/Header.ts'

function Header() {
    return (
        <Layout.Header style={styles.header}>
            <div>
                <Typography.Title level={2} style={styles.logo}>Eggify</Typography.Title>
            </div>
        </Layout.Header>
    )
}

export default Header