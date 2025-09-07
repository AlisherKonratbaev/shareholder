import {Col, Row, Typography} from "antd";
import {shareholderStore} from "../../store/ShareholderStore.ts";
import {useEffect} from "react";
import styles from './shareholder.module.scss'
import {observer} from "mobx-react";
import ShareholderTable from "./shareholderTable";
import ShareholderPie from "./shareholderPie";


const Shareholder = observer(() => {
    useEffect(() => {
        shareholderStore.GetHolders()
        shareholderStore.GetData()
    }, []);

    return (
        <Row className={styles.root} gutter={32}>
            <Col span={24}>
                <Typography.Title level={3} className={styles.title}>
                    Структура акционеров
                </Typography.Title>
            </Col>
            <Col xs={{span: 24}} sm={{span: 24}} md={{span: 24}} lg={{span: 12}} className={styles.tableWrap}>
                <ShareholderTable/>
            </Col>
            <Col xs={{span: 24}} sm={{span: 24}} md={{span: 24}} lg={{span: 12}}>
                <ShareholderPie/>
            </Col>
        </Row>
    )
});

export default Shareholder;