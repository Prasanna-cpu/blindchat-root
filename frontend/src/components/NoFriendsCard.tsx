import React from 'react';

const NoFriendsCard: React.FunctionComponent = () => {
    return (
        <div className="card bg-violet-900/50 p-6 text-center">
            <h3 className="font-semibold text-lg mb-2">No friends yet</h3>
            <p className="text-base-content opacity-70">
                Connect with language partners below to start practicing together!
            </p>
        </div>
    );
};

export default NoFriendsCard;