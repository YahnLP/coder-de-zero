notes = []
while (ligne = gets)
  commande, valeur = ligne.split
  case commande
  when "note"
    n = Integer(valeur, exception: false)
    if n && n.between?(0, 20)
      notes << n
    else
      puts "refus"
    end
  when "moyenne"
    puts(notes.empty? ? "aucune" : format("%.1f", notes.sum.fdiv(notes.size)))
  when "lister"
    puts notes.join(" ")
  when "quitter"
    break
  when nil
    next
  else
    puts "inconnu"
  end
end
