import {Table, Typography} from "antd";
import styles from "../shareholder.module.scss";
import {ShareholderColumns} from "../constants.ts";
import {shareholderStore} from "../../../store/ShareholderStore.ts";
import {observer} from "mobx-react";

const ShareholderTable = observer(() => {
    return (
        <>
            <Table
                className={styles.table}
                columns={ShareholderColumns}
                bordered
                loading={shareholderStore.isLoading}
                dataSource={shareholderStore.holderItems}
                pagination={false}
            />

            <Typography.Text className={styles.date}>
                Дата последнего обновления этой структуры: {shareholderStore.date}
            </Typography.Text>
        </>
    );
})

export default ShareholderTable;