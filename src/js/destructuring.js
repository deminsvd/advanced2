const character = {
  name: 'Лучник',
  type: 'Bowman',
  health: 50,
  level: 3,
  attack: 40,
  defence: 10,
  special: [
    {
      id: 8,
      name: 'Двойной выстрел',
      icon: 'http://...',
      description: 'Двойной выстрел наносит двойной урон'
    }, 
    {
      id: 9,
      name: 'Нокаутирующий удар',
      icon: 'http://...'
      // <- обратите внимание, описание "засекречено"
    }
  ]	
}

export function destructuring (character) {
    const {special} = character;
    const final = [];
    special.forEach(function(item) {
         const {id, name, description = 'Описание недоступно', icon} = item;
         final.push({
             id: id,
             name: name,
             description: description,
             icon: icon
         })
         });
    

    return final;
}

console.log(destructuring(character));