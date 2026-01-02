import { LightningElement,api } from 'lwc';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import INDUSTRY_FIELD from '@salesforce/schema/Account.Industry';
import ANNUAL_REVENUE from '@salesforce/schema/Account.AnnualRevenue';
import TYPE_FIELD from '@salesforce/schema/Account.Type'
import { NavigationMixin } from 'lightning/navigation';
export default class RecordFormDemo extends NavigationMixin(LightningElement) {
  
objectName=ACCOUNT_OBJECT
fieldList=[NAME_FIELD,INDUSTRY_FIELD,ANNUAL_REVENUE,TYPE_FIELD]

        successHandler(event){
        console.log(event.detail.id)
       
        }
}