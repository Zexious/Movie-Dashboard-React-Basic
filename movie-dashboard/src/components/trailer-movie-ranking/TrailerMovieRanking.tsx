import React, { useEffect, useRef, useState } from 'react';
import { TrendingAllMovieTv } from '../../model/popular';
import { getTrending } from '../../services/api';
import './TrailerMovieRanking.css';

const TrailerRankingHome: React.FC = () => {
    type TabKey = 'all' | 'movie' | 'tv';
    const [topAll, setTopAll] = useState<(TrendingAllMovieTv & { type: 'all' })[]>([]);
    const [topMovies, setTopMovies] = useState<(TrendingAllMovieTv & { type: 'movie' })[]>([]);
    const [topTv, setTopTv] = useState<(TrendingAllMovieTv & { type: 'tv' })[]>([]);
    const [activeTab, setActiveTab] = useState<TabKey>('all');

    const hasFetched = useRef<Record<TabKey, boolean>>({
        all: false,
        movie: false,
        tv: false,
    });

    const items = activeTab === 'movie' ? topMovies : activeTab === 'tv' ? topTv : topAll;

    useEffect(() => {
        const preloadAllTabs = async () => {
            try {
                const [allRes, movieRes, tvRes] = await Promise.all([
                    getTrending('all', 'week'),
                    getTrending('movie', 'week'),
                    getTrending('tv', 'week')
                ]);

                setTopAll(allRes.items.slice(0, 20).map(item => ({ ...item, type: 'all' as const })));
                setTopMovies(movieRes.items.slice(0, 20).map(item => ({ ...item, type: 'movie' as const })));
                setTopTv(tvRes.items.slice(0, 20).map(item => ({ ...item, type: 'tv' as const })));

                hasFetched.current = {
                    all: true,
                    movie: true,
                    tv: true,
                };
            } catch (err) {
                console.error('Failed to preload data:', err);
            }
        };

        preloadAllTabs();
    }, []);

    return (
        <div className='trailer-home'>
            <div className='trailer-nav'>
                <div>Latest Trailer</div>
                <div className="tab-buttons">
                    {(['all', 'movie', 'tv'] as TabKey[]).map((tab) => (
                        <button
                            key={tab}
                            className={activeTab === tab ? 'active' : ''}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab === 'all' ? '🔥 All' : tab === 'movie' ? '🎬 Movies' : '📺 TV Shows'}
                        </button>
                    ))}
                </div>
            </div>

            <div className='trailer-list'>
                {items.map((item) => {
                    console.log(item, 'items')
                    const imagePath = item.backdrop || item.poster;
                    const imageUrl = imagePath
                        ? `https://media.themoviedb.org/t/p/w220_and_h330_face${imagePath}`
                        : '/placeholder-image.jpg';
                    const imageSrcSet = imagePath
                        ? `https://media.themoviedb.org/t/p/w220_and_h330_face${imagePath} 1x, https://media.themoviedb.org/t/p/w440_and_h660_face${imagePath} 2x`
                        : undefined;
                    const title = item.title || item.name;

                    return (
                        <div key={`${item.type}-${item.id}`} className='trailer-box'>
                            <div className="trailer-item">
                                <div className='trailer-video'>
                                    <img
                                        loading="lazy"
                                        className="poster"
                                        src={imageUrl}
                                        srcSet={imageSrcSet}
                                        alt={title}
                                    />
                                    <div className="play-overlay">
                                        <span>▶</span>
                                    </div>
                                </div>

                                <div className='trailer-info'>
                                    <span>{title}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TrailerRankingHome;
