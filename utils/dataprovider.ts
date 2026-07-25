import { tr } from '@faker-js/faker';
import {parse} from 'csv-parse/sync';
import fs from 'fs';

export class DataProvider{

static getTestDatafromJSON(filepath:string){

        let data:any = JSON.parse(fs.readFileSync(filepath,'utf8'));
        return data;

    }


static getTestDatafromCSV(filepath:string){

    let data:any = parse(fs.readFileSync(filepath), {columns:true, skip_empty_lines:true}); 
    return data;

}

}

