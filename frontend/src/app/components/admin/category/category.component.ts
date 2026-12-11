import { Component, OnInit } from '@angular/core';
import { CategoryService, ICategory } from '../../../services/category.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css',
})
export class CategoryComponent implements OnInit {

  categoryObj: ICategory = { name: '', imageUrl: '' };
  categoryList:ICategory[]=[];

  imagePreview!: string;
  isEdit: boolean = false;
  error: string = '';
  success: string = '';

  constructor(private catService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  onImageSelect(event: any) {
    const file = event.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      this.categoryObj.imageUrl = reader.result as string;
      this.imagePreview = reader.result as string;
    };

    reader.readAsDataURL(file);
  }

  save() {
    this.catService.save(this.categoryObj).subscribe({
      next: () => {
        this.success="Category Saved Successfully...!";
        this.loadCategories();
        setTimeout(() => {
          this.success='';
        }, 3000);
      },error:(err)=>{
        this.error = err.error || err.message|| "Error occured";
        console.error(err);
        console.log(err.error.error || err.message);
        setTimeout(() => {
          this.error = '';
        }, 3000);
      }
    });
  }

  loadCategories(){
    this.catService.getAll().subscribe({
      next: (res) => {
       this.categoryList=res;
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

  edit(category:ICategory){
    this.isEdit=true;
    this.categoryObj ={...category};
    this.imagePreview = category.imageUrl;
  }

  update(){

      if(!this.categoryObj.id) return

      this.catService.update(this.categoryObj.id, this.categoryObj).subscribe({
        next: () => {
          this.isEdit=false;
          this.success = 'Category updated Successfully...!';
          this.loadCategories();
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

  delete(id:number){
    if(!id) return

    if(confirm('Are you sure you want to delete??')){
      this.catService.delete(id).subscribe({
        next: () => {         
          this.success = 'Category Deleted Successfully...!';
          this.loadCategories();
          setTimeout(() => {
            this.success = '';
          }, 3000);
        }
      });
    }

  }
}
