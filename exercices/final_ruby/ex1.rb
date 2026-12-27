notes = []
while (ligne = gets)
  commande, valeur = ligne.split
  case commande
  when "note"
    notes << valeur.to_i
  when "lister"
    puts notes.join(" ")
  when "quitter"
    break
  end
end
