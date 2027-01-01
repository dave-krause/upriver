import json
import urllib.request

url = "https://api.water.noaa.gov/nwps/v1/gauges/tren4"

response = urllib.request.urlopen(url)
gauge = json.load(response)

print(gauge["name"])
print(gauge["status"]["observed"]["primary"])
print(gauge["status"]["observed"]["validTime"])
print(gauge["flood"]["categories"]["minor"]["stage"])

height = gauge["status"]["observed"]["primary"]
minor = gauge["flood"]["categories"]["minor"]["stage"]
print(minor-height)
