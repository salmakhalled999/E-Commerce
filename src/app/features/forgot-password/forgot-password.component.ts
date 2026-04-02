import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { AuthService } from '../../core/services/auth/auth.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { validate } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent implements OnInit {
  private readonly authService = inject(AuthService)
  private readonly FB = inject(FormBuilder)
  private readonly router = inject(Router)

  stepNumber: WritableSignal<number> = signal(1)
  errorMsgForgotPass: WritableSignal<string> = signal('')
  successMsgForgotPass: WritableSignal<string> = signal('')

  errorMsgVerifyResetCode: WritableSignal<string> = signal('')
  successMsgVerifyResetCode: WritableSignal<string> = signal('')
  
  errorMsgResetPassword: WritableSignal<string> = signal('')
  successMsgResetPassword: WritableSignal<string> = signal('')
  

  forgotPasswordForm !: FormGroup
  verifyResetCodeForm !: FormGroup
  resetPasswordForm !: FormGroup

  ngOnInit(): void {
    this.initializatinForms()
  }


  initializatinForms() {
    this.forgotPasswordForm = this.FB.group({
      email: [null, [Validators.required, Validators.email]]
    })

    this.verifyResetCodeForm = this.FB.group({
      resetCode: [null, [Validators.required]]
    })

    this.resetPasswordForm = this.FB.group({
      email: [null, [Validators.required, Validators.email]],
      newPassword: [null, [Validators.required , Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[#?!@$%^&*-]).{8,}$/)]]
    })
  }

  forgotPassword(){
    // console.log(this.forgotPasswordForm.value)
    this.authService.forgotPassword(this.forgotPasswordForm.value).subscribe({
      next:(res)=>{
        // 0. hide error message
          this.errorMsgForgotPass.set('')
        // 1. show success message
          this.successMsgForgotPass.set(`${res.message} , email is successfully`)
        // 2. navigate to login
        setTimeout(()=>{
          this.stepNumber.set(2)
        },1000)
        console.log(res);
        
      },
      error:(err)=>{
        console.log(err);
          // 0. hide success message
          this.successMsgForgotPass.set('')
          // 1. show error message
          this.errorMsgForgotPass.set(err.error.message)
      }
    })
    
  }

  verifyResetCode(){
    // console.log(this.verifyResetCodeForm.value);
    this.authService.verifyResetCode(this.verifyResetCodeForm.value).subscribe({
      next:(res)=>{
        // 0- hide error message
        this.errorMsgVerifyResetCode.set('')
        // 1- show success message
        this.successMsgVerifyResetCode.set(`correct code`)
        // 2- navigate to third step
        setTimeout(()=>{
          this.stepNumber.set(3)
        },3000)
        console.log(res);
      },
      error:(err)=>{
        // 0- hide success message
        this.successMsgVerifyResetCode.set('')
        // 1- show error message
        this.errorMsgVerifyResetCode.set(`${err.error.message}`)
        console.log(err);
      }
    })

  }

  resetPassword(){
    // console.log(this.resetPasswordForm.value);
    this.authService.resetPassword(this.resetPasswordForm.value).subscribe({
      next:(res)=>{
        // 0- hide error message
        this.errorMsgResetPassword.set('')
        // 1-show success message
        this.successMsgResetPassword.set(`${res.message}, password changed successfully`)
        // 2-navigate to log in
        setTimeout(()=>{
          this.router.navigate(['/login'])
        },1000)
        console.log(res);
      },
      error:(err)=>{
        // 0-hide success message
        this.successMsgResetPassword.set('')
        // 1-show error message
        this.errorMsgResetPassword.set(`${err.error.message}`)
        console.log(err);
      }
    })

    
  }
}
