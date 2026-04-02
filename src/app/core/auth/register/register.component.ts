import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { required } from '@angular/forms/signals';
import { Router, RouterLink } from "@angular/router";
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-register',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent implements OnInit{
  private readonly fb = inject(FormBuilder)
  private readonly authService = inject(AuthService)
  private readonly router = inject(Router)
    isHedden : WritableSignal<boolean>= signal(true)
    isHeddenConfirmPass : WritableSignal<boolean>= signal(true)
  registerForm !:FormGroup 
  errorMsg : WritableSignal<string> = signal('')
  successMsg : WritableSignal<string> = signal('')

  ngOnInit(): void {
    this.formInit()
  }

  formInit(){
    this.registerForm = this.fb.group({
    name : [null ,[Validators.required , Validators.minLength(3) , Validators.maxLength(20)]],
    email : [null ,[Validators.required , Validators.email]],
    password : [null ,[Validators.required , Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&#^()_\-+=]).{8,}$/)]],
    rePassword : [null , [Validators.required]],
    phone : [null ,[Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)]]
  }, {validators:[this.confirmPassword]})
  }


  confirmPassword(group:AbstractControl){
    // 1- password value
    let password = group.get('password')?.value
    // 2- re-password value
    let rePassword = group.get('rePassword')?.value

    // 1- if(password value == re-password value) else miss match
    if(password == rePassword){
      return null ;
    }
    else{
      return{mismatch : true}
    }
  }

  register(){
    if(this.registerForm.valid){
      this.authService.signUp(this.registerForm.value).subscribe({
        next:(res)=>{
          console.log(res)
          //0- hide error message
          this.errorMsg.set('')
          //1- show success message
          this.successMsg.set(`${res.message}, Account Created Successfully`)
          //2- navigate to login page
          setTimeout(()=>{
            this.router.navigate(['/login'])
          }, 2000)
        },
        error:(err)=>{
          console.log(err)
          //0- hide success message
          this.successMsg.set('')
          //1- show error message
          this.errorMsg.set(err.error.message)
        }
      })

    }
  }

}
