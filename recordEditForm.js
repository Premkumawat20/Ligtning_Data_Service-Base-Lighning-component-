import { LightningElement } from 'lwc';
import CONTACT_OBJECT from '@salesforce/schema/Contact'
import Name from '@salesforce/schema/Contact.Name'
import Phone from '@salesforce/schema/Contact.Phone'
import Email from '@salesforce/schema/Contact.Email'
import Title from '@salesforce/schema/Contact.Title'
import AccountId from '@salesforce/schema/Contact.AccountId'
export default class RecordEditForm extends LightningElement {
        objectName=CONTACT_OBJECT
        fields={
            Contact_Name : Name,
            Contact_Phone :Phone,
            Contact_Email:Email,
            Contact_Title:Title,
            Contact_AccountId:AccountId
        }
}