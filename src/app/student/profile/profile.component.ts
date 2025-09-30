import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { UtilisateurDto } from '../../api/model/utilisateur-dto';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  student?: UtilisateurDto;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => this.student = user ?? undefined);
  }
}



