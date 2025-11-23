import React, { useState } from 'react'
import data from './data';
import './styles.css';

const Accordion = () => {
  const [selected, setSelected] = useState(null);
  const [enableMultiSelection, setEnableMultiSelection] = useState(false);
  const [multiple, setMultiple] = useState([]);

  const handleSingleSelection = (currentId) => {
    setSelected(currentId === selected ? null : currentId);
  }

  const handleMultiSelection = (currentId) => {
    let copyMultiple = [...multiple];
    const findIndexOfCurrent = copyMultiple.indexOf(currentId);
    console.log(findIndexOfCurrent);
    if (findIndexOfCurrent === -1){
        copyMultiple.push(currentId);
    } else {
        copyMultiple.splice(findIndexOfCurrent, 1);
    }
    setMultiple(copyMultiple);
    console.log(selected, multiple)
  }

  return (
    <div className='wrapper'>
        <button onClick={() => setEnableMultiSelection(!enableMultiSelection)}>Enable Multi Selection</button>
      <div className="accordion">
        {data && data.length > 0 ? (
            data.map(dataItem => (
                <div className='item' key={dataItem.id}>
                    <h3 onClick={ enableMultiSelection ? () => handleMultiSelection(dataItem.id) : () => handleSingleSelection(dataItem.id)}>{dataItem.title}</h3>
                    <span>+</span>
                    {selected === dataItem.id || multiple.indexOf(dataItem.id) !== -1 ? (
                        <div className='content'>{dataItem.description}</div>
                    ) : (
                        null
                    )}
                </div>
            ))
        ) : (
        <div>No data found!</div>)}
      </div>
    </div>
  )
}

export default Accordion;
