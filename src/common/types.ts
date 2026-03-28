export interface Customer {
  id: number;
  civilite: string;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  adresse: string;
  code_postal: string;
  ville: string;
  departement: string;
  societe: string;
  site_web: string;
  password_hash?: string;
}

export interface JwtPayload {
  id: number;
  email: string;
  nom: string;
  prenom: string;
}
