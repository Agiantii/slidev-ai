const express = require('express');
const { join, extname } = require('path');
const fs = require('fs');
const app = express();

// 匹配 /presentation/:id/* 的所有子路径
app.get('/api/presentation/:id/*', async (req, res) => {
    const id = req.params.id;
    const paths = req.params['0'].split('/');
    
    // 拼接动态路径
    const filePath = join(
        process.cwd(),
        'presentation',
        id.toString(),
        ...paths,
    );

    // 文件存在性检查
    if (!fs.existsSync(filePath)) {
        return res.status(404).send('Not found');
    }

    // 根据文件扩展名设置正确的 MIME 类型
    const extension = extname(filePath).toLowerCase();
    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpg',
        '.jpeg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.wav': 'audio/wav',
        '.mp4': 'video/mp4',
        '.woff': 'font/woff',
        '.woff2': 'font/woff2',
        '.ttf': 'font/ttf',
        '.eot': 'application/vnd.ms-fontobject',
    };
    
    const mimeType = mimeTypes[extension] || 'application/octet-stream';
    // res.setHeader('Content-Type', mimeType);

    // 返回文件
    res.sendFile(filePath);
});

// 匹配 /assets/* 的所有子路径
app.get('/api/assets/*', async (req, res) => {
    const paths = req.params['0'].split('/');
    
    // 拼接动态路径
    const filePath = join(
        process.cwd(),
        'presentation',
        '1', // 默认使用第一个演示文稿
        ...paths,
    );

    // 文件存在性检查
    if (!fs.existsSync(filePath)) {
        return res.status(404).send('Not found');
    }

    // 根据文件扩展名设置正确的 MIME 类型
    const extension = extname(filePath).toLowerCase();
    const mimeTypes = {
        '.html': 'text/html',
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpg',
        '.jpeg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.wav': 'audio/wav',
        '.mp4': 'video/mp4',
        '.woff': 'font/woff',
        '.woff2': 'font/woff2',
        '.ttf': 'font/ttf',
        '.eot': 'application/vnd.ms-fontobject',
    };
    
    const mimeType = mimeTypes[extension] || 'application/octet-stream';
    // res.setHeader('Content-Type', mimeType);

    // 返回文件
    res.sendFile(filePath);
});

// 可选：匹配仅访问 /presentation/:id
app.get('/api/presentation/:id', async (req, res) => {
    const id = req.params.id;
    const filePath = join(
        process.cwd(),
        'presentation',
        id.toString(),
        'index.html'
    );

    res.sendFile(filePath);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Express server running on port ${PORT}`);
});