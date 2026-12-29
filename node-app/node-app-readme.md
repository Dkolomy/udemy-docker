cd ../node-app
ls

docker build . -t my-file-writer

docker images

docker run -it my-file-writer

docker exec -it /image_id/ sh

