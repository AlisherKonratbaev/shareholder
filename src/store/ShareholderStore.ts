import {makeAutoObservable} from "mobx";
import type {IShareholder} from "./types.ts";
import axiosInstance from "../api/axiosInstance.ts";
import data from './data.json'
import {generateRandomHexColor} from "./utils.ts";

class ShareholderStore {
    constructor() {
        makeAutoObservable(this)
    }

    holderItems: IShareholder[] = []
    isLoading = true
    date: string = ''

    get holderItemsForPie() {
        return this.holderItems.map(item => ({
            name: item.holder,
            value: item.share_percent
        }))
    }

    get pieColors() {
        return this.holderItems.map(() => generateRandomHexColor())
    }

    GetHolders = async () => {
        this.isLoading = true
        await axiosInstance.get('1')

        this.isLoading = false

        const items: Map<string, IShareholder> = new Map()

        Array.from(data.SBER).forEach((item) => {
            if (!items.has(item.holder)) {
                items.set(item.holder, {...item, share_percent: +item.share_percent})
            }
        })

        this.holderItems = Array.from(items.values()).sort((a, b) => b.share_percent - a.share_percent)
    }

    GetData = () => {
        const data = new Date()
        const day = this.getDateWithZero(data.getDate())
        const month = this.getDateWithZero(data.getMonth() + 1)
        const year = data.getFullYear()

        this.date = `${day}.${month}.${year}`
    }

    getDateWithZero = (date: number) => {
        return String(date).length > 1 ? date : `0${date}`
    }
}

export const shareholderStore = new ShareholderStore();