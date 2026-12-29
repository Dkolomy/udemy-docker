# Check images
docker images

cd ../python-app
ls

# Create new image with name: my-calendar
docker build . -t my-calendar

# Create new container (runs one time)
docker run -it my-calendar

# check already ran containers
docker ps -a
