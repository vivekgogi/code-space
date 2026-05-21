import React from 'react';
import Avatar from 'react-avatar';

const Client = ({username}) => {
    return (
        <div className="client">
            <div className="clientAvatarWrapper">
                <Avatar name={username} size={32} round="6px" />
                <span className="statusDot"></span>
            </div>
            <span className="userName" title={username}>{username}</span>
        </div>
    );
};

export default Client;