import { Dimensions } from "react-native"
const { width,height } = Dimensions.get("window")
const BASE_WIDTH = 375 

export class Theme {
    static colors= {
        white : "#ffff",
        gray:'rgba(71, 71, 71, 0.86)',
        update : '#0077ffff',
        delete : '#ff00eeff',
        floating : '#9500ffff'
    }
    static scale =(size: number) => (width / BASE_WIDTH) * size
    static currentHeight = height
}
