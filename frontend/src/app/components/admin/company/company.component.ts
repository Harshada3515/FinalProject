import { Component, OnInit } from '@angular/core';
import { CompanyService, ICompany } from '../../../services/company.service';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-company',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './company.component.html',
  styleUrl: './company.component.css',
})
export class CompanyComponent implements OnInit {
  companyObj: ICompany = { name: '', imageUrl: '' };
  companyList: ICompany[] = [];

  imagePreview!: string;
  isEdit: boolean = false;
  success: string = '';
  error: string = '';

  constructor(private cs: CompanyService) {}

  ngOnInit(): void {
    this.getAll();
  }

  onImageSelect(event: any) {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      this.companyObj.imageUrl = reader.result as string;
      this.imagePreview = reader.result as string;
    };

    reader.readAsDataURL(file);
  }

  getAll() {
    this.cs.getAll().subscribe({
      next: (res) => {
        this.companyList = res;
        console.log(res);
      },
      error: (err) => {
        this.error = err.error || err.message || 'Error occured';
        console.error(err);
        console.log(err.error.error || err.message);
        setTimeout(() => {
          this.error = '';
        }, 3000);
      },
    });
  }

  save() {
    this.cs.save(this.companyObj).subscribe({
      next: () => {
        this.success = 'Company Saved Successfully...!';
        this.getAll();
        setTimeout(() => {
          this.success = '';
        }, 3000);
      },
      error: (err) => {
        this.error = err.error || err.message || 'Error occured';
        console.error(err);
        console.log(err.error.error || err.message);
        setTimeout(() => {
          this.error = '';
        }, 3000);
      },
    });
  }

  edit(company: ICompany) {
    this.isEdit = true;
    this.companyObj = { ...company };
    this.imagePreview = company.imageUrl;
  }

  update() {
    if (!this.companyObj.id) return;

    this.cs.update(this.companyObj.id, this.companyObj).subscribe({
      next: () => {
        this.isEdit = false;
        this.success = 'Company updated Successfully...!';
        this.getAll();
        setTimeout(() => {
          this.success = '';
        }, 3000);
      },
      error: (err) => {
        this.isEdit = false;
        this.error = err.error || err.message || 'Error occured';
        console.error(err);
        console.log(err.error.error || err.message);
        setTimeout(() => {
          this.error = '';
        }, 3000);
      },
    });
  }

  delete(id: number) {
    if (!id) return;

    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to delete this Record?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete',
      confirmButtonColor: '#dc3545',
    }).then((res) => {
      if (res.isConfirmed) {
        this.cs.delete(id).subscribe({
          next: () => {
            this.success = 'Company deleted successfully!';
            this.getAll();
          },
          error: () => (this.error = 'Failed to delete Company.'),
        });
      }
    });
  }
}
