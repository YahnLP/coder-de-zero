use std::io::BufRead;

fn main() {
    let mut taches: Vec<(String, bool)> = Vec::new();
    for ligne in std::io::stdin().lock().lines() {
        let ligne = ligne.unwrap();
        let (commande, reste) = ligne.split_once(' ').unwrap_or((ligne.as_str(), ""));
        match commande {
            "ajouter" => taches.push((reste.to_string(), false)),
            "lister" => {
                for (i, (texte, faite)) in taches.iter().enumerate() {
                    println!("{} [{}] {}", i + 1, if *faite { "x" } else { " " }, texte);
                }
            }
            "quitter" => break,
            _ => {}
        }
    }
}
