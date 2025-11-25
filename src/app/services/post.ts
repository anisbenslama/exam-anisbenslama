import { Injectable } from '@angular/core';
import { Post } from '../models/post';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private postList: Post[] = [
    { id: '1', titre: "Premier post", contenu: 'détails premier post' },
    { id: '2', titre: "Deuxième post", contenu: 'détails deuxième post' },
    { id: '3', titre: "Troisième post", contenu: 'détails troisième post' },
  ];

  constructor() { }

  // Méthode pour récupérer les posts
  getPosts(): Observable<Post[]> {
    return of(this.postList);
  }

  // Méthodes CRUD (exemples)
  getPost(id: string): Post | undefined {
    return this.postList.find(p => p.id === id);
  }

  addPost(post: Post) {
    this.postList.push(post);
  }

  updatePost(id: string, post: Post) {
    const index = this.postList.findIndex(p => p.id === id);
    if (index !== -1) {
      this.postList[index] = post;
    }
  }

  deletePost(id: string) {
    this.postList = this.postList.filter(p => p.id !== id);
  }
}
