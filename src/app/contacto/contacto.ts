import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  imports: [ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  private formBuilder = inject(FormBuilder);

  formularioContacto = this.formBuilder.group({
    name: ['', [Validators.required, Validators.maxLength(20)]],
    email: ['', [Validators.required, Validators.email]],
    telefono: ['', [Validators.required, Validators.maxLength(10)]],
  });

 enviar() {
  console.log(this.formularioContacto.valid);

  if (this.formularioContacto.valid) {
    alert('Datos enviados de manera correcta al servidor');
  } else {
    alert('Los valores ingresados en el formulario son incorrectos');
  }
}
}