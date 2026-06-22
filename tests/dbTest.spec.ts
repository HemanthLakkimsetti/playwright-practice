import {test,expect} from '@playwright/test'
import { queryDatabase } from '../utils/dbHelper'

test('db connection test', async({page})=>{
    const users : any = await queryDatabase('update address set firstname = ');
    const user1 = users[2].firstname
    console.log(`First name is ${user1}`)

})