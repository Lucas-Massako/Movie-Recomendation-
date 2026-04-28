export class CreateUserDto {
  email!: string;
  password!: string;
  preferredGenres?: string; // Optionnel (ex: "Action,Sci-Fi")
}