import { AbstractControl, ValidationErrors, Validator, ValidatorFn } from "@angular/forms";

export class CustomValidators{


    static patternValidator( regex:RegExp , error:ValidationErrors):ValidatorFn{
        
        return (control:AbstractControl):{
            [key:string]:any 
        } |null=>{
    if(!control.value){
        return null;
    }



    const valid =regex.test(control.value);


    return valid ? null : error;
        };
      
}




static validateDateOfBirth(control:AbstractControl) :ValidationErrors | null {
    const dob = new Date(control.value);




const   today = new Date();

   const eighteenYearAgo = new Date();


   
return null;

}



static passwordMatchVlidator(control :AbstractControl){
    const newPassword :string =control.get('newPassword')?.value;

    const confirmPassword :string =control.get('confirmPassword')?.value;


    if(newPassword !== confirmPassword){
        control.get('confirmPassword')?.setErrors({
  NoPasswordMatch :true
        });
    }
}

}