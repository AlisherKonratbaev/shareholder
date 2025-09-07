import styles from "../shareholder.module.scss";
import {Cell, Pie, PieChart, ResponsiveContainer, Tooltip} from "recharts";
import {shareholderStore} from "../../../store/ShareholderStore.ts";
import {observer} from "mobx-react";

const ShareholderPie = observer(() => {
    return (
        <div className={styles.pieWrap}>
            <div className={styles.pieContainer}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart width={400} height={400}>
                        <Pie
                            dataKey="value"
                            data={shareholderStore.holderItemsForPie}
                            innerRadius={60}
                            outerRadius={120}
                        >
                            {shareholderStore.holderItemsForPie.map((_, index) => (
                                <Cell key={`cell-${index}`} fill={shareholderStore.pieColors[index]}/>
                            ))}
                        </Pie>
                        <Tooltip/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <ul className={styles.pieList}>
                {shareholderStore.holderItemsForPie.map((item, index) => (
                    <li className={styles.pieListItem} key={item.name}>
                                    <span className={styles.pieListCircle}
                                          style={{backgroundColor: shareholderStore.pieColors[index]}}></span>
                        {item.name}
                    </li>
                ))}
            </ul>
        </div>
    );
})

export default ShareholderPie;