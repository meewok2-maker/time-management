import React from 'react';
import './CornerDecorations.css';
import member1 from '../assets/bp_member_1.png';
import member2 from '../assets/bp_member_2.png';
import member3 from '../assets/bp_member_3.png';
import member4 from '../assets/bp_member_4.png';

const CornerDecorations = () => {
    return (
        <div className="corner-decorations">
            <img src={member1} alt="K-pop decoration top left" className="corner-image top-left" />
            <img src={member2} alt="K-pop decoration top right" className="corner-image top-right" />
            <img src={member3} alt="K-pop decoration bottom left" className="corner-image bottom-left" />
            <img src={member4} alt="K-pop decoration bottom right" className="corner-image bottom-right" />
        </div>
    );
};

export default CornerDecorations;
