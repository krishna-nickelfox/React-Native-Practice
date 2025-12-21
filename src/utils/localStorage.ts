import AsyncStorage from "@react-native-async-storage/async-storage";

export class LocalStorage{
    static async getItem(key:string){
        return await AsyncStorage.getItem(key)
    }
    static async setItem(key:string,data:string){
     await   AsyncStorage.setItem(key,data)
    }
    static  async removeItem(key:string){
        AsyncStorage.removeItem(key)
    }
}