import type {ColumnsType} from 'antd/lib/table'
import type {IShareholder} from "../../store/types.ts";
import styles from './shareholder.module.scss'

export const ShareholderColumns: ColumnsType<IShareholder> = [
    {
        title: 'Держатель акции',
        dataIndex: 'holder',
        key: 'holder',
        className: styles.holderCol
    },
    {
        title: '% Доли',
        dataIndex: 'share_percent',
        key: 'share_percent',
        className: styles.percentCol,
        render: (_, record) => (
            `${record.share_percent} %`
        )
    },
]