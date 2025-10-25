import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { PostService } from '../../services/post.service';
import { Post } from '../../interfaces/post';


@Component({
  selector: 'app-add',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './add-post.component.html',
  styleUrls: ['./add-post.component.css'],
})
export class AddPostComponent {
  newPost: Post = {
    title: '',
    description: '',
    imageUrl: '',
  };

 constructor(private postService: PostService, private router: Router) {}

addPost() {
  this.postService.addPost(this.newPost).subscribe(() => {
    alert('Post agregado correctamente!');
    this.router.navigate(['/']);
  });
}

}